import { Assessments } from "@/components/Assessments";
import { BookingProvider } from "@/components/BookingProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function AssessmentsPage() {
  return <BookingProvider><Header /><main className="min-h-[60vh]"><Assessments showPageAction /></main><Footer /></BookingProvider>;
}
