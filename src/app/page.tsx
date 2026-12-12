import { Hero } from "@/components/Hero";
import { About, Skills, Process, Pricing, Testimonials, Faq } from "@/components/Sections";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (<><Hero /><About /><Skills /><Services /><Projects /><Process /><Pricing /><Testimonials /><Faq /><Contact /></>);
}
