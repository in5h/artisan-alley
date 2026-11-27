export interface Craft {id:string;name:string;category:string;price:number;sellerId:string;image:string;description:string}
export interface Seller {id:string;name:string;bio:string;city:string}
export const crafts: Craft[] = [
  {
    "id": "craft-1",
    "name": "Clay vase",
    "category": "Ceramics",
    "price": 850,
    "sellerId": "clay",
    "image": "https://images.pexels.com/photos/15122643/pexels-photo-15122643.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Clay vase, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-2",
    "name": "Speckled mug",
    "category": "Ceramics",
    "price": 1025,
    "sellerId": "clay",
    "image": "https://images.pexels.com/photos/15440831/pexels-photo-15440831.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Speckled mug, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-3",
    "name": "Serving bowl",
    "category": "Ceramics",
    "price": 1200,
    "sellerId": "clay",
    "image": "https://images.pexels.com/photos/6692130/pexels-photo-6692130.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Serving bowl, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-4",
    "name": "Ceramic planter",
    "category": "Ceramics",
    "price": 1375,
    "sellerId": "clay",
    "image": "https://images.pexels.com/photos/4509012/pexels-photo-4509012.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Ceramic planter, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-5",
    "name": "Woven tote",
    "category": "Textiles",
    "price": 1550,
    "sellerId": "loom",
    "image": "https://images.pexels.com/photos/7418496/pexels-photo-7418496.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Woven tote, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-6",
    "name": "Rattan basket",
    "category": "Textiles",
    "price": 1725,
    "sellerId": "loom",
    "image": "https://images.pexels.com/photos/11021162/pexels-photo-11021162.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Rattan basket, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-7",
    "name": "Macrame hanging",
    "category": "Textiles",
    "price": 1900,
    "sellerId": "loom",
    "image": "https://images.pexels.com/photos/5467463/pexels-photo-5467463.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Macrame hanging, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-8",
    "name": "Cotton coaster",
    "category": "Textiles",
    "price": 2075,
    "sellerId": "loom",
    "image": "https://images.pexels.com/photos/34667125/pexels-photo-34667125.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Cotton coaster, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-9",
    "name": "Amber candle",
    "category": "Candles",
    "price": 2250,
    "sellerId": "glow",
    "image": "https://images.pexels.com/photos/4502448/pexels-photo-4502448.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Amber candle, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-10",
    "name": "Lavender candle",
    "category": "Candles",
    "price": 2425,
    "sellerId": "glow",
    "image": "https://images.pexels.com/photos/6755743/pexels-photo-6755743.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Lavender candle, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-11",
    "name": "Beeswax candle",
    "category": "Candles",
    "price": 2600,
    "sellerId": "glow",
    "image": "https://images.pexels.com/photos/6311868/pexels-photo-6311868.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Beeswax candle, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-12",
    "name": "Cedar candle",
    "category": "Candles",
    "price": 2775,
    "sellerId": "glow",
    "image": "https://images.pexels.com/photos/12349435/pexels-photo-12349435.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Cedar candle, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-13",
    "name": "Embroidered pouch",
    "category": "Textiles",
    "price": 2950,
    "sellerId": "loom",
    "image": "https://images.pexels.com/photos/7262726/pexels-photo-7262726.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Embroidered pouch, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-14",
    "name": "Block print scarf",
    "category": "Textiles",
    "price": 3125,
    "sellerId": "loom",
    "image": "https://images.pexels.com/photos/5806998/pexels-photo-5806998.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Block print scarf, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-15",
    "name": "Quilted cushion",
    "category": "Textiles",
    "price": 3300,
    "sellerId": "loom",
    "image": "https://images.pexels.com/photos/13638771/pexels-photo-13638771.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Quilted cushion, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-16",
    "name": "Linen runner",
    "category": "Textiles",
    "price": 3475,
    "sellerId": "loom",
    "image": "https://images.pexels.com/photos/28613062/pexels-photo-28613062.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Linen runner, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-17",
    "name": "Clay plate",
    "category": "Ceramics",
    "price": 3650,
    "sellerId": "clay",
    "image": "https://images.pexels.com/photos/11371877/pexels-photo-11371877.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Clay plate, made in small batches with thoughtful details. A simple addition to your everyday space."
  },
  {
    "id": "craft-18",
    "name": "Woven mat",
    "category": "Textiles",
    "price": 3825,
    "sellerId": "loom",
    "image": "https://images.pexels.com/photos/11055170/pexels-photo-11055170.jpeg?auto=compress&cs=tinysrgb&w=900",
    "description": "Woven mat, made in small batches with thoughtful details. A simple addition to your everyday space."
  }
];
export const sellers: Seller[] = [{"id": "clay", "name": "Clay & Earth", "bio": "Small batch pottery and ceramics.", "city": "Multan"}, {"id": "loom", "name": "The Quiet Loom", "bio": "Handwoven and stitched home goods.", "city": "Lahore"}, {"id": "glow", "name": "Soft Glow Studio", "bio": "Hand-poured candles for everyday rituals.", "city": "Islamabad"}];
export const money=(n:number)=>`Rs. ${n.toLocaleString("en-PK")}`;