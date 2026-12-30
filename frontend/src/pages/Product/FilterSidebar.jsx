import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Stack from "@mui/material/Stack";
import Slider from "@mui/material/Slider";
import { Box, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const FilterSidebar = () => {
  return (
    <aside
      className={` bg-white px-5 xl:px-0 fixed top-0  z-9999 xl:z-0 h-full left-0 xl:relative overflow-y-auto duration-300 w-[90%] sm:w-[60%] md:w-full ${
        true ? "translate-x-0  " : "-translate-x-full"
      } 
        xl:translate-x-0 !xl:w-[50%]"`}
    >
      <div className="flex justify-between items-center py-3 border-b-2 xl:hidden">
        <h2 className="font-medium text-[20px]">Filters</h2>
        <IconButton onClick={() => setShowSidebar(false)}>
          <CloseIcon />
        </IconButton>
      </div>
      {/* brands */}
      {[].length > 0 && (
        <div className="mt-5">
          <div className="border-b-2">
            <h2 className="font-medium text-[17px]">Brand</h2>
          </div>
          <FormGroup className="mt-4 ml-1">
            {filters?.brands?.map((brand) => (
              <FormControlLabel
                key={brand}
                control={
                  <Checkbox
                    onChange={() => handleCheck("brands", brand)}
                    checked={selectedFilters.brands.includes(brand)}
                    sx={{
                      width: "30px",
                      height: "30px",
                      transform: "scale(0.8)",
                      color: "gray",
                      "&.Mui-checked": { color: "#ff4545" },
                    }}
                  />
                }
                label={brand}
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
      )}
      {/* discounts */}
      {[].length > 0 && (
        <div className="mt-5">
          <div className="border-b-2">
            <h2 className="font-medium text-[17px]">Discount</h2>
          </div>
          <FormGroup className="mt-4 ml-1">
            {filters.discounts.map((d) => (
              <FormControlLabel
                key={d}
                control={
                  <Checkbox
                    onChange={() => handleCheck("discounts", d)}
                    checked={selectedFilters.discounts.includes(d)}
                    sx={{
                      width: "30px",
                      height: "30px",
                      transform: "scale(0.8)",
                      color: "gray",
                      "&.Mui-checked": { color: "#ff4545" },
                    }}
                  />
                }
                label={`${d}% Off Or More`}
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
      )}
      {/* colors */}
      {[].length > 0 && (
        <div className="mt-5">
          <div className="border-b-2">
            <h2 className="font-medium text-[17px]">Color</h2>
          </div>
          <div className="mt-4 flex gap-4">
            {filters.colors.map((color) => (
              <span
                onClick={() => handleColorSelect(color)}
                style={{ backgroundColor: color }}
                className=" cursor-pointer h-5 w-5 rounded-full inline-block"
              ></span>
            ))}
          </div>
        </div>
      )}
      // specifications
      {[] && [].length > 0 && (
        <div className="mt-5">
          {Object.entries(filters.specifications).map(([specName, values]) => (
            <div key={specName} className="mb-5">
              <div className="border-b-2">
                <h2 className="font-medium text-[17px]">{specName}</h2>
              </div>
              <FormGroup className="mt-4 ml-1">
                {values.map((v) => (
                  <FormControlLabel
                    key={v}
                    control={
                      <Checkbox
                        onChange={() => handleSpecCheck(specName, v)}
                        checked={
                          selectedFilters.specifications[specName]?.includes(
                            v,
                          ) || false
                        }
                        sx={{
                          width: "30px",
                          height: "30px",
                          transform: "scale(0.8)",
                          color: "gray",
                          "&.Mui-checked": { color: "#ff4545" },
                        }}
                      />
                    }
                    label={v}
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
          ))}
        </div>
      )}
      // min and max price
      {true && (
        <div className="mt-5 pb-10">
          <div className="border-b-2">
            <h2 className="font-medium text-[17px]">Price</h2>
          </div>
          <Box sx={{ marginTop: 1, paddingX: "10px" }}>
            <Stack
              spacing={2}
              direction="row"
              sx={{ alignItems: "center", mb: 1 }}
            >
              <Slider
                aria-label="Volume"
                sx={{
                  color: "#ff4545",
                  "& .MuiSlider-thumb": { backgroundColor: "#ff4545" },
                  "& .MuiSlider-rail": { color: "#d1d1d1" },
                  "& .MuiSlider-track": { color: "#ff4545" },
                }}
              />
            </Stack>
          </Box>
          <div className="flex justify-between -mt-4 px-2.5">
            <span className="numText text-[16px] font-medium">₹ 99</span>
            <span className="numText text-[16px] font-medium">₹ 1000</span>
          </div>
        </div>
      )}
    </aside>
  );
};

export default FilterSidebar;
