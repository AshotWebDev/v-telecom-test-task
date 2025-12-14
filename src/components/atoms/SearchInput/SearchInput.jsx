import { Search } from "lucide-react";
import React, { useState } from "react";

function SearchInput() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      {/* Desktop input */}
      <input
        type="text"
        placeholder="Search..."
        className="hidden lg:block w-[200px] h-8 pl-3 focus:outline-none bg-transparent text-black dark:text-white rounded-md "
      />

      {/* Search icon */}
      <Search
        className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 w-[20px] h-[20px] lg:w-[15px] lg:h-[15px] cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      />

      {/* Mobile search input */}
      {isOpen && (
        <div className="fixed z-50 top-20 left-0 w-full px-4 flex items-center h-16 bg-white dark:bg-[#2B3A4A]">
          <input
            type="text"
            placeholder="Search..."
            className="w-full h-10 px-3 rounded-md border border-gray-300 focus:outline-none text-black dark:text-white bg-white dark:bg-gray-800"
            autoFocus
          />
          <button className="bg-violet-600 w-9  flex justify-center items-center h-10 rounded-md">
            <Search
              className="text-white w-[20px] h-[20px] lg:w-[15px] lg:h-[15px] cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}
            />
          </button>
        </div>
      )}
    </div>
  );
}

export default SearchInput;
