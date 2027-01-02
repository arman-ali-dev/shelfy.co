import React, { useEffect, useState } from "react";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Slider from "@mui/material/Slider";
import { Box, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const filters = {
  discounts: [10, 30, 40, 50, 60],
  colors: ["black", "blue", "red", "green", "black", "brown"],
  specifications: { Size: ["S", "M", "L", "XL", "XXL"] },
  minPrice: 499,
  maxPrice: 2499,
};

const toggle = (list = [], item) =>
  list.includes(item) ? list.filter((v) => v !== item) : [...list, item];

const CheckGroup = ({ title, options, selected = [], onToggle, getLabel }) => (
  <div className="mt-5">
    <div className="border-b-2">
      <h2 className="font-medium text-[17px]">{title}</h2>
    </div>
    <FormGroup className="mt-4 ml-1">
      {options.map((option) => (
        <FormControlLabel
          key={option}
          control={
            <Checkbox
              checked={selected.includes(option)}
              onChange={() => onToggle(option)}
              sx={{
                width: "30px",
                height: "30px",
                transform: "scale(0.8)",
                color: "gray",
                "&.Mui-checked": { color: "#ff4545" },
              }}
            />
          }
          label={getLabel ? getLabel(option) : option}
          sx={{
            alignItems: "center",
            "& .MuiFormControlLabel-label": {
              color: "#9D9C9C",
              fontSize: "15px",
              fontFamily: "IM Fell English SC, serif",
            },
          }}
        />
      ))}
    </FormGroup>
  </div>
);

const FilterSidebar = ({
  showSidebar = false,
  setShowSidebar = () => {},
  onFilterChange,
}) => {
  const [value, setValue] = useState([filters.minPrice, filters.maxPrice]);
  const [selectedFilters, setSelectedFilters] = useState({
    colors: [],
    discounts: [],
    specifications: {},
    minPrice: null,
    maxPrice: null,
  });

  useEffect(() => {
    onFilterChange?.(selectedFilters);
  }, [selectedFilters]);

  const handleCheck = (key, item) => {
    setSelectedFilters((prev) => ({ ...prev, [key]: toggle(prev[key], item) }));
  };

  const handleSpecCheck = (specKey, item) => {
    setSelectedFilters((prev) => ({
      ...prev,
      specifications: {
        ...prev.specifications,
        [specKey]: toggle(prev.specifications[specKey], item),
      },
    }));
  };

  const handlePriceChange = (event, newValue) => {
    setValue(newValue);
    setSelectedFilters((prev) => ({
      ...prev,
      minPrice: newValue[0],
      maxPrice: newValue[1],
    }));
  };

  return (
    <>
      {showSidebar && (
        <div
          className="fixed inset-0 bg-black/40 z-9998 xl:hidden"
          onClick={() => setShowSidebar(false)}
        />
      )}

      <aside
        className={`bg-white px-5 xl:px-0 fixed top-0 left-0 z-9999 xl:z-0 h-full xl:relative overflow-y-auto duration-300 w-[90%] sm:w-[60%] md:w-[50%] xl:w-full ${
          showSidebar ? "translate-x-0" : "-translate-x-full"
        } xl:translate-x-0`}
      >
        <div className="flex justify-between items-center py-3 border-b-2 xl:hidden">
          <h2 className="font-medium text-[20px]">Filters</h2>
          <IconButton onClick={() => setShowSidebar(false)}>
            <CloseIcon />
          </IconButton>
        </div>

        <CheckGroup
          title="Discount"
          options={filters.discounts}
          selected={selectedFilters.discounts}
          onToggle={(d) => handleCheck("discounts", d)}
          getLabel={(d) => `${d}% Off Or More`}
        />

        <div className="mt-5">
          <div className="border-b-2">
            <h2 className="font-medium text-[17px]">Color</h2>
          </div>
          <div className="mt-4 flex gap-4">
            {filters.colors.map((color) => (
              <span
                key={color}
                title={color}
                onClick={() => handleCheck("colors", color)}
                style={{ backgroundColor: color }}
                className={`cursor-pointer h-5 w-5 rounded-full inline-block ${
                  selectedFilters.colors.includes(color)
                    ? "ring-2 ring-offset-2 ring-[#ff4545]"
                    : ""
                }`}
              />
            ))}
          </div>
        </div>

        {Object.entries(filters.specifications).map(([specName, values]) => (
          <CheckGroup
            key={specName}
            title={specName}
            options={values}
            selected={selectedFilters.specifications[specName]}
            onToggle={(v) => handleSpecCheck(specName, v)}
          />
        ))}

        <div className="mt-5 pb-10">
          <div className="border-b-2">
            <h2 className="font-medium text-[17px]">Price</h2>
          </div>
          <Box sx={{ mt: 1, px: "10px" }}>
            <Slider
              aria-label="Price range"
              value={value}
              min={filters.minPrice}
              max={filters.maxPrice}
              onChange={handlePriceChange}
              sx={{
                color: "#ff4545",
                "& .MuiSlider-rail": { color: "#d1d1d1" },
              }}
            />
          </Box>
          <div className="flex justify-between px-2.5">
            <span className="numText text-[16px] font-medium">
              ₹ {value[0]}
            </span>
            <span className="numText text-[16px] font-medium">
              ₹ {value[1]}
            </span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default FilterSidebar;
