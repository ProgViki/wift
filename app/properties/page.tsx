import PropertyGrid from "@/components/property/PropertyGrid";
import SearchBar from "@/components/filters/SearchBar";
import FilterSidebar from "@/components/filters/FilterSidebar";
import { properties } from "@/data/mockProperties";

export default function PropertiesPage() {
  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
      
      <div className="lg:col-span-1">
        <FilterSidebar onFilter={(f) => console.log(f)} />
      </div>

      <div className="lg:col-span-3 space-y-4">
        <SearchBar onSearch={(q) => console.log(q)} />
        <PropertyGrid data={properties} />
      </div>

    </div>
  );
}