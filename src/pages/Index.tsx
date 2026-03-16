import { useState, useMemo, useCallback, useEffect } from "react";
import { Plus, Download, GraduationCap, Users, FileSpreadsheet, Search as SearchIcon, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import StudentTable from "@/components/StudentTable";
import StudentForm from "@/components/StudentForm";
import SearchBar from "@/components/SearchBar";
import LoadingSpinner from "@/components/LoadingSpinner";
import { exportToExcel } from "@/utils/exportToExcel";
import type { Student } from "@/utils/exportToExcel";

const INITIAL_STUDENTS: Student[] = [
  { id: "1", name: "Alice Johnson", email: "alice@university.edu", age: 21 },
  { id: "2", name: "Bob Smith", email: "bob@university.edu", age: 23 },
  { id: "3", name: "Carol Williams", email: "carol@university.edu", age: 20 },
  { id: "4", name: "David Chen", email: "david.chen@university.edu", age: 22 },
  { id: "5", name: "Emma Davis", email: "emma.d@university.edu", age: 19 },
];

const Index = () => {
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [dark, setDark] = useState(() =>
    typeof window !== "undefined" && document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return q
      ? students.filter(
          (s) => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)
        )
      : students;
  }, [students, search]);

  const avgAge = useMemo(() => {
    if (students.length === 0) return 0;
    return Math.round(students.reduce((sum, s) => sum + s.age, 0) / students.length);
  }, [students]);

  const simulateAsync = useCallback((fn: () => void) => {
    setLoading(true);
    setTimeout(() => {
      fn();
      setLoading(false);
    }, 1200);
  }, []);

  const handleAdd = () => {
    setEditingStudent(null);
    setFormOpen(true);
  };

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setFormOpen(true);
  };

  const handleFormSubmit = (data: Omit<Student, "id">) => {
    setFormOpen(false);
    simulateAsync(() => {
      if (editingStudent) {
        setStudents((prev) =>
          prev.map((s) => (s.id === editingStudent.id ? { ...s, ...data } : s))
        );
      } else {
        setStudents((prev) => [...prev, { ...data, id: crypto.randomUUID() }]);
      }
    });
  };

  const handleDeleteConfirm = () => {
    if (!deleteId) return;
    const id = deleteId;
    setDeleteId(null);
    simulateAsync(() => {
      setStudents((prev) => prev.filter((s) => s.id !== id));
    });
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-500">
      {loading && <LoadingSpinner />}

      {/* Hero Header */}
      <header className="gradient-header px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 shadow-lg animate-float">
                <GraduationCap className="h-7 w-7 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-primary-foreground">
                    Students Manager
                </h1>
                <p className="mt-0.5 text-sm text-primary-foreground/60 font-medium">
                  Manage, track, and export your student records effortlessly.
                </p>
              </div>
            </div>
            <button
              onClick={() => setDark(!dark)}
              className="theme-toggle"
              title={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8" style={{ marginTop: "-4.5rem" }}>
        {/* Stat Cards */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3 animate-slide-up">
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 transition-colors">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Total Students
                </p>
                <p className="text-2xl font-extrabold text-foreground tracking-tight">
                  {students.length}
                </p>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 transition-colors">
                <SearchIcon className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Filtered Results
                </p>
                <p className="text-2xl font-extrabold text-foreground tracking-tight">
                  {filtered.length}
                </p>
              </div>
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl transition-colors"
                style={{ background: "hsl(var(--success) / 0.1)" }}
              >
                <FileSpreadsheet className="h-5 w-5" style={{ color: "hsl(var(--success))" }} />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Average Age
                </p>
                <p className="text-2xl font-extrabold text-foreground tracking-tight">
                  {avgAge}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between animate-fade-in">
          <div className="w-full sm:max-w-xs">
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={handleAdd} className="shadow-primary btn-glow rounded-xl font-semibold transition-all duration-300 hover:scale-[1.03]">
              <Plus className="mr-1.5 h-4 w-4" /> Add Student
            </Button>
            <Button
              variant="outline"
              onClick={() => exportToExcel(students, "all-students")}
              disabled={students.length === 0}
              className="rounded-xl font-semibold transition-all duration-300 hover:scale-[1.03]"
            >
              <Download className="mr-1.5 h-4 w-4" /> Export All
            </Button>
            {search && filtered.length > 0 && (
              <Button
                variant="outline"
                onClick={() => exportToExcel(filtered, "filtered-students")}
                className="rounded-xl font-semibold transition-all duration-300 hover:scale-[1.03]"
              >
                <Download className="mr-1.5 h-4 w-4" /> Export Filtered
              </Button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="animate-scale-in">
          <StudentTable students={filtered} onEdit={handleEdit} onDelete={setDeleteId} />
        </div>

        {/* Footer */}
        <footer className="mt-10 pb-10 text-center">
          <p className="text-xs text-muted-foreground/60 font-medium">
            Built with React, Tailwind CSS & shadcn/ui • Student Management System
          </p>
        </footer>
      </main>

      {/* Form Dialog */}
      <StudentForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingStudent}
      />

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={(v) => !v && setDeleteId(null)}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-destructive" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <AlertDialogTitle className="text-center text-lg">Delete Student</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              This action cannot be undone. Are you sure you want to remove this student from the list?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center gap-3 pt-2">
            <AlertDialogCancel className="rounded-xl font-semibold">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-xl font-semibold"
            >
              Yes, Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Index;
