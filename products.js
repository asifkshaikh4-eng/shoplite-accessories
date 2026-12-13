// Sample product information for this fictional shop.
const products = [
  {
    id: 1, name: "Studio Wireless", category: "Audio", price: 2499,
    image: "headphones.jpg", detailImage: "headphones-detail.jpg",
    description: "Comfortable over-ear headphones.",
    details: "Enjoy music, podcasts and calls with soft cushioned ear cups and a lightweight adjustable headband. Designed for everyday use at home, while travelling or at work.",
    specs: { "Type": "Over-ear wireless", "Connectivity": "Bluetooth 5.3", "Battery life": "Up to 30 hours", "Charging": "USB-C", "Colour": "Black", "In the box": "Headphones, charging cable" }
  },
  {
    id: 2, name: "Pocket Buds", category: "Audio", price: 1499,
    image: "earbuds.jpg", detailImage: "earbuds-detail.jpg",
    description: "Compact earbuds and charging case.",
    details: "Lightweight wireless earbuds with a pocket-friendly charging case. Simple touch controls make it easy to listen to music and answer calls on the go.",
    specs: { "Type": "True wireless earbuds", "Connectivity": "Bluetooth 5.3", "Battery life": "Up to 5 hours per charge", "Charging case": "Up to 20 hours total", "Colour": "Cream", "In the box": "Earbuds, case, USB-C cable" }
  },
  {
    id: 3, name: "Power Go", category: "Charging", price: 1299,
    image: "power-bank.jpg", detailImage: "power-bank-detail.jpg",
    description: "A slim everyday power bank.",
    details: "A compact portable power bank with USB-A and USB-C ports and an LED battery-level indicator. Designed to fit easily into a small bag.",
    specs: { "Capacity": "10,000 mAh", "Output": "Up to 18 W", "Ports": "USB-A and USB-C", "Input": "USB-C", "Colour": "Graphite", "In the box": "Power bank, charging cable" }
  },
  {
    id: 4, name: "Dual Wall Charger", category: "Charging", price: 699,
    image: "wall-charger.jpg", detailImage: "wall-charger-detail.jpg",
    description: "Compact two-port wall adapter.",
    details: "A space-saving wall adapter with two USB-A charging ports, ideal for everyday charging of compatible devices.",
    specs: { "Type": "Wall charging adapter", "Output ports": "2 × USB-A", "Maximum output": "12 W shared", "Plug": "US two-pin (illustrative)", "Colour": "White", "In the box": "Wall adapter" }
  },
  {
    id: 5, name: "Soft Touch Case", category: "Accessories", price: 499,
    image: "phone-case.jpg", detailImage: "phone-case-detail.jpg",
    description: "A protective sage-green phone case.",
    details: "A soft-touch case with a flexible edge and raised camera surround. The matte finish provides a comfortable grip and a minimal design.",
    specs: { "Material": "Flexible TPU", "Finish": "Soft matte", "Compatibility": "Sample phone model", "Features": "Raised edges, button covers", "Colour": "Sage green", "In the box": "Phone case" }
  },
  {
    id: 6, name: "Braided USB-C", category: "Charging", price: 349,
    image: "usb-cable.jpg", detailImage: "usb-cable-detail.jpg",
    description: "Durable one-metre charging cable.",
    details: "A flexible braided cable with USB-C connectors on both ends. Suitable for charging and basic data transfer with compatible devices.",
    specs: { "Connector": "USB-C to USB-C", "Length": "1 metre", "Charging": "Up to 60 W compatible devices", "Material": "Braided nylon", "Colour": "Black", "In the box": "USB-C cable" }
  }
];
