import Product from '../models/Product.js';

export const getProducts = async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, inStock, isPackage } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (isPackage !== undefined) filter.isPackage = isPackage === 'true';

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (inStock === 'true') filter.stock = { $gt: 0 };
    if (inStock === 'false') filter.stock = 0;

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({ isFeatured: true, isPackage: false }).limit(8);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPackages = async (req, res) => {
  try {
    const packages = await Product.find({ isPackage: true }).sort({ price: 1 });
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, category, price, oldPrice, unit, image, stock, isFeatured, isPackage, packageItems } = req.body;

    if (!name || !category || price === undefined || !unit || !image) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const existing = await Product.findOne({ slug });
    if (existing) {
      return res.status(400).json({ message: 'Product with this name already exists' });
    }

    const product = await Product.create({
      name,
      slug,
      description: description || '',
      category,
      price: Number(price),
      oldPrice: oldPrice ? Number(oldPrice) : undefined,
      unit,
      image,
      stock: stock !== undefined ? Number(stock) : 0,
      isFeatured: isFeatured || false,
      isPackage: isPackage || false,
      packageItems: packageItems || [],
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const { name, description, category, price, oldPrice, unit, image, stock, isFeatured, isPackage, packageItems } = req.body;

    if (name) {
      product.name = name;
      product.slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
    if (description !== undefined) product.description = description;
    if (category) product.category = category;
    if (price !== undefined) product.price = Number(price);
    if (oldPrice !== undefined) product.oldPrice = oldPrice ? Number(oldPrice) : null;
    if (unit) product.unit = unit;
    if (image) product.image = image;
    if (stock !== undefined) product.stock = Number(stock);
    if (isFeatured !== undefined) product.isFeatured = isFeatured;
    if (isPackage !== undefined) product.isPackage = isPackage;
    if (packageItems !== undefined) product.packageItems = packageItems;

    const updated = await product.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    await product.deleteOne();
    res.json({ message: 'Product removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductStats = async (req, res) => {
  try {
    const total = await Product.countDocuments();
    res.json({ total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
