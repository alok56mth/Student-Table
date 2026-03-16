import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { UserPlus, UserPen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Student } from "@/utils/exportToExcel";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  age: z.coerce.number().int().min(1, "Age must be at least 1").max(150, "Age must be at most 150"),
});

type FormData = z.infer<typeof schema>;

interface StudentFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Student, "id">) => void;
  initialData?: Student | null;
}

const StudentForm = ({ open, onClose, onSubmit, initialData }: StudentFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (open) {
      reset(
        initialData
          ? { name: initialData.name, email: initialData.email, age: initialData.age }
          : { name: "", email: "", age: undefined as unknown as number }
      );
    }
  }, [open, initialData, reset]);

  const onFormSubmit = (data: FormData) => {
    onSubmit(data as Omit<Student, "id">);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md rounded-2xl">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary shadow-sm">
              {initialData ? (
                <UserPen className="h-5 w-5 text-white" />
              ) : (
                <UserPlus className="h-5 w-5 text-white" />
              )}
            </div>
            <DialogTitle className="text-xl font-bold">
              {initialData ? "Edit Student" : "Add New Student"}
            </DialogTitle>
          </div>
        </DialogHeader>
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-5 pt-2">
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-sm font-semibold">Name</Label>
            <Input
              id="name"
              {...register("name")}
              placeholder="John Doe"
              className="rounded-xl h-10 border-border/50 focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all duration-300"
            />
            {errors.name && (
              <p className="text-xs text-destructive font-medium flex items-center gap-1 mt-1">
                <span className="inline-block h-1 w-1 rounded-full bg-destructive" />
                {errors.name.message}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-sm font-semibold">Email</Label>
            <Input
              id="email"
              {...register("email")}
              placeholder="john@example.com"
              className="rounded-xl h-10 border-border/50 focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all duration-300"
            />
            {errors.email && (
              <p className="text-xs text-destructive font-medium flex items-center gap-1 mt-1">
                <span className="inline-block h-1 w-1 rounded-full bg-destructive" />
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="age" className="text-sm font-semibold">Age</Label>
            <Input
              id="age"
              type="number"
              {...register("age")}
              placeholder="20"
              className="rounded-xl h-10 border-border/50 focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all duration-300"
            />
            {errors.age && (
              <p className="text-xs text-destructive font-medium flex items-center gap-1 mt-1">
                <span className="inline-block h-1 w-1 rounded-full bg-destructive" />
                {errors.age.message}
              </p>
            )}
          </div>
          <div className="flex justify-end gap-3 pt-3">
            <Button type="button" variant="outline" onClick={onClose} className="rounded-xl font-semibold">
              Cancel
            </Button>
            <Button type="submit" className="rounded-xl font-semibold shadow-primary btn-glow transition-all duration-300">
              {initialData ? "Update Student" : "Add Student"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default StudentForm;
