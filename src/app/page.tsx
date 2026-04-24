import CardFeature from "../components/cardFeature/cardFeature";
import OfferCard from "../components/OfferCard/OfferCard";
import Products from "../components/Products/Products";
import ShopByCategory from "../components/ShopByCategory/ShopByCategory";
import Slider from "../components/Slider/Slider";
import Subscribtion from "../components/Subscribtion/Subscribtion";
import ImageSlider from "@/assets/images/home-slider-1-d79601a8.png";
import { getUserToken } from "./myUtil";

export default function Page() {
  return (
    <>
      <Slider imageList={[ImageSlider.src]} />
      <CardFeature />
      <ShopByCategory />
      <OfferCard />
      <Products />
      <Subscribtion />
    </>
  );
}
