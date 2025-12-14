import React, { useState } from 'react'
import DropDownItem from "@/components/atoms/DropDawnItem/DropDawnItem";
import DropDown from "@/components/molecules/DropDawn/DropDawn";
import Button from "@/components/atoms/Button/Button";
import { flagsData } from "@/data/flagsData";

function LanguageSwitcher() {
  const [selected, setSelected] = useState(flagsData[0]);

  const handleSelect = (item) => {
    setSelected(item);
    // TODO: add your language switching logic here
    console.log("Selected language:", item.name);
  };

  return (
    <DropDown menuWidth="min-w-[120px]">
      {/* Dropdown trigger button */}
      <Button
        label={selected.name}
        icon={<img src={selected.flag} alt={selected.name} className="w-4 h-4 rounded-sm" />}
        variant="ghost"
        size="sm"
        showChevron
      />

      {/* Dropdown items */}
      {flagsData.map((item) => (
        <DropDownItem key={item.id} onClick={() => handleSelect(item)}>
          <div className="flex items-center gap-2">
            <img src={item.flag} alt={item.name} className="w-4 h-4 rounded-sm" />
            <span>{item.name}</span>
          </div>
        </DropDownItem>
      ))}
    </DropDown>
  );
}

export default LanguageSwitcher