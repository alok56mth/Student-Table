import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export interface Student {
  id: string;
  name: string;
  email: string;
  age: number;
}

export const exportToExcel = (students: Student[], filename: string) => {
  const data = students.map(({ name, email, age }) => ({
    Name: name,
    Email: email,
    Age: age,
  }));
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
  const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
  saveAs(blob, `${filename}.xlsx`);
};
