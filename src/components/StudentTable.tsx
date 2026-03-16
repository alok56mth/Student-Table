import { Pencil, Trash2, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Student } from "@/utils/exportToExcel";

interface StudentTableProps {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (id: string) => void;
}

const AVATAR_COLORS = [
  "linear-gradient(135deg, hsl(234, 85%, 60%), hsl(260, 80%, 62%))",
  "linear-gradient(135deg, hsl(165, 70%, 46%), hsl(185, 60%, 48%))",
  "linear-gradient(135deg, hsl(340, 75%, 55%), hsl(360, 70%, 60%))",
  "linear-gradient(135deg, hsl(38, 92%, 55%), hsl(25, 85%, 55%))",
  "linear-gradient(135deg, hsl(200, 80%, 50%), hsl(220, 75%, 55%))",
];

const StudentTable = ({ students, onEdit, onDelete }: StudentTableProps) => {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted/80 animate-float">
          <UserX className="h-10 w-10 text-muted-foreground/60" />
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-foreground/80">No students found</p>
          <p className="text-sm text-muted-foreground mt-1">Add a student or adjust your search filters.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card overflow-hidden rounded-2xl">
      <Table>
        <TableHeader>
          <TableRow className="border-b-2 border-border/40 bg-muted/30 hover:bg-muted/30">
            <TableHead className="font-bold text-[11px] uppercase tracking-widest text-muted-foreground py-4">Name</TableHead>
            <TableHead className="font-bold text-[11px] uppercase tracking-widest text-muted-foreground py-4">Email</TableHead>
            <TableHead className="font-bold text-[11px] uppercase tracking-widest text-muted-foreground text-center w-20 py-4">Age</TableHead>
            <TableHead className="font-bold text-[11px] uppercase tracking-widest text-muted-foreground text-right w-28 py-4">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.map((s, i) => (
            <TableRow
              key={s.id}
              className="group table-row-enter transition-all duration-200 hover:bg-primary/[0.03] border-border/30"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <TableCell className="py-3.5">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-xs font-bold text-white shadow-sm transition-transform duration-200 group-hover:scale-110"
                    style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
                  >
                    {s.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <span className="font-semibold text-foreground">{s.name}</span>
                </div>
              </TableCell>
              <TableCell className="text-muted-foreground font-medium">{s.email}</TableCell>
              <TableCell className="text-center">
                <span className="count-badge text-secondary-foreground">
                  {s.age}
                </span>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1.5 opacity-40 transition-opacity duration-200 group-hover:opacity-100">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-200 hover:scale-110"
                    onClick={() => onEdit(s)}
                    title="Edit"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 rounded-lg hover:bg-destructive/10 text-destructive hover:text-destructive transition-all duration-200 hover:scale-110"
                    onClick={() => onDelete(s.id)}
                    title="Delete"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default StudentTable;
