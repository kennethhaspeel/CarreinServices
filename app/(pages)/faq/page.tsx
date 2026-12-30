
import type { Metadata } from "next";
import FaqLijst from "./Components/FaqLijst";

export const metadata: Metadata = {
  title: 'Veelgestelde vragen',
  description: 'Bekijk de veelgestelde vragen over Carrein Services.',
  alternates: {
    canonical: '/faq',
  },
}
const FaqPage = () => {
  return (
    <>
     <FaqLijst />
    </>
  );
};

export default FaqPage;
