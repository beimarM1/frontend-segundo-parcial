export const ProductCard = ({ image, name, price }) => {
  return (
    <div className="bg-[#1e293b] border border-gray-700 rounded-xl p-4 hover:scale-105 transition">
      <img
        src={image}
        alt={name}
        className="w-full h-40 object-cover rounded-md mb-3"
      />
      <h3 className="text-lg font-semibold text-gray-100">{name}</h3>
      <p className="text-accent font-bold">${price}</p>
    </div>
  );
};
