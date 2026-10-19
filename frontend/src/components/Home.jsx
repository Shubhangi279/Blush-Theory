
function Home() {
  let nails = [
    {
      name: "Pink Nails",
      price: 499,
      image: "https://i.pinimg.com/736x/cb/b3/56/cbb35641f4c6065686fbf51f5660267f.jpg"
    },
    {
      name: "French Nails",
      price: 699,
      image: "https://i.pinimg.com/1200x/65/0a/4f/650a4f2876fa9d7d9a627627c25c4ae7.jpg"
    },
    {
      name: "Glitter Nails",
      price: 599,
      image: "https://i.pinimg.com/1200x/4e/3b/a1/4e3ba15f2001a70df8f0f77edc9ce790.jpg"
    },
    {
      name: "Floral Nails",
      price: 799,
      image: "https://i.pinimg.com/736x/72/54/e5/7254e57b047668f35ff90966f89c297f.jpg"
    },
    {
      name: "Red Nails",
      price: 399,
      image: "https://i.pinimg.com/736x/30/dc/2e/30dc2eff26d9758521c67c439cb12cb3.jpg"
    },
    {
      name: "Party Nails",
      price: 899,
      image: "https://i.pinimg.com/736x/d9/5c/44/d95c44c22bfc234754e098b391a79bfd.jpg"
    }
  ];

  return (
    <div id="home" className="p-8 bg-pink-50">
      <h2 className="text-3xl font-bold text-center text-pink-700 mb-3">
        Beautiful Nails, Beautiful You
      </h2>

      <p className="text-center mb-8">
        Explore our beautiful nail designs.
      </p>

      <div id="nails" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {nails.map((nail, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-10 text-center">
            <img
              src={nail.image}
              alt={nail.name}
              className="w-full h-100 object-cover rounded-lg"
            />

            <h3 className="text-xl font-bold mt-3">
              {nail.name}
            </h3>

            <p className="text-pink-700 text-lg mt-2">
              Price: ₹{nail.price}
            </p>

            <button className="bg-pink-600 text-white px-5 py-2 rounded mt-3 hover:bg-pink-800">
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
