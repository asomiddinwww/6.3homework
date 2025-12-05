import React, { useState } from "react";
import { Search, Menu, User, Heart, ShoppingBag, X } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  const [cartCount, setCartCount] = useState(1);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="w-full border-b bg-white relative">
      <div className="max-w-[1300px] mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link to='/' className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
            U
          </div>
          <div className="text-[22px] font-semibold text-purple-600 whitespace-nowrap">
            uzum market
          </div>
        </Link>

        <div className="hidden md:flex items-center flex-1 gap-3 max-w-[700px]">
          <button
            onClick={() => setCatalogOpen(!catalogOpen)}
            className="flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-lg"
          >
            <Menu className="w-5 h-5" />
            <span className="font-medium">Katalog</span>
          </button>

          <div className="flex-1 flex items-center border rounded-xl overflow-hidden">
            <input
              type="text"
              placeholder="Mahsulotlar va turkumlar izlash"
              className="w-full px-4 py-2 outline-none"
            />
            <div className=" px-4 flex items-center justify-center">
              <Search className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 text-gray-700">
          <div className="flex items-center gap-1 cursor-pointer hover:text-black">
            <User className="w-5 h-5" />
            <span>Kirish</span>
          </div>

          <div className="flex items-center gap-1 cursor-pointer hover:text-black">
            <Heart className="w-5 h-5" />
            <span>Saralangan</span>
          </div>

          <div
            className="relative flex items-center gap-1 cursor-pointer hover:text-black"
            onClick={() => setCartCount(cartCount + 1)}
          >
            <ShoppingBag className="w-5 h-5" />
            <Link to={"/shopcard"}>Savat</Link>
            <span className="absolute -top-2 -right-3 bg-purple-600 text-white text-[12px] px-2 py-[2px] rounded-md">
              {cartCount}
            </span>
          </div>
        </div>

        <button className="md:hidden" onClick={() => setMobileMenu(true)}>
          <Menu className="w-7 h-7" />
        </button>
      </div>

      {catalogOpen && (
        <div className="absolute left-0 right-0 bg-white border-b shadow p-5 z-20 hidden md:block">
          <div className="max-w-[1300px] mx-auto">
            <p className="text-gray-600">Katalog bo‘limlari…</p>
          </div>
        </div>
      )}

      {mobileMenu && (
        <div className="fixed inset-0 bg-black/40 z-40 md:hidden">
          <div className="w-[260px] h-full bg-white p-5 shadow-xl">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-lg font-semibold">Menyu</h2>
              <X
                className="cursor-pointer"
                onClick={() => setMobileMenu(false)}
              />
            </div>

            <ul className="flex flex-col gap-4 text-gray-700">
              <li className="flex items-center gap-2">
                <User /> Kirish
              </li>
              <li className="flex items-center gap-2">
                <Heart /> Saralangan
              </li>
              <li className="flex items-center gap-2">
                <ShoppingBag /> Savat ({cartCount})
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
