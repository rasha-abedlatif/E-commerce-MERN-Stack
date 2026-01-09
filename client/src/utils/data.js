import casualImg from "./Images/casual.jpg";
import formalImg from "./Images/formal.jpg";
import winterImg from "./Images/winter.jpg";
import westernImg from "./Images/western.jpg";
import ethnicImg from "./Images/ethnic.jpg";

export const category = [
  {
    img: casualImg,
    name: "Casual Wear",
    off: "20-40% OFF",
  },
  {
    img: formalImg,
    name: "Formal Wear",
    off: "10-20% OFF",
  },
  {
    img: winterImg,
    name: "Winter Wear",
    off: "20-40% OFF",
  },
  {
    img: westernImg,
    name: "Western Wear",
    off: "30-40% OFF",
  },
  {
    img: ethnicImg,
    name: "Ethnic Wear",
    off: "10-40% OFF",
  },
];


export const filter = [
  {
    name: "Product Categories",
    value: "category",
    items: [
      "Men",
      "Women",
      "Kids",
      "Bags",
      "Accessories",
      "Casual Wear",
      "Formal Wear",
      "Winter Wear",
      "Ethnic Wear",
    ],
  },
  {
    name: "Filter by Price",
    value: "price",
    items: [],
  },
  {
    name: "Filter by Size",
    value: "size",
    items: ["S", "M", "L", "XL", "XXL"],
  },
];
