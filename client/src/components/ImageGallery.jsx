import { HOME_GALLERY } from '../data/homeImages';

const ImageGallery = () => (
  <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div className="text-center">
      <h2 className="section-title">Our Grocery Collection</h2>
      <p className="section-subtitle">Fresh products, local service, trusted quality</p>
    </div>
    <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-5">
      {HOME_GALLERY.map((src, i) => (
        <div
          key={i}
          className="group overflow-hidden rounded-2xl shadow-card transition-transform hover:-translate-y-1 hover:shadow-card-hover"
        >
          <img
            src={src}
            alt={`GharKirana gallery ${i + 1}`}
            className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  </section>
);

export default ImageGallery;
