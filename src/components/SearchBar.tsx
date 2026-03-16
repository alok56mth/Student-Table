import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar = ({ value, onChange }: SearchBarProps) => (
  <div className="relative group">
    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-all duration-300 group-focus-within:text-primary group-focus-within:scale-110" />
    <Input
      placeholder="Search by name or email..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="pl-10 bg-card border-border/50 rounded-xl shadow-sm transition-all duration-300 focus:shadow-md focus:border-primary/40 focus:ring-2 focus:ring-primary/10 h-10"
    />
  </div>
);

export default SearchBar;
