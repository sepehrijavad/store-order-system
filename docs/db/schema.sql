PRAGMA foreign_keys = ON;

CREATE TABLE Seller (
  seller_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);
CREATE TABLE Customer (
  customer_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);
CREATE TABLE Product (
  product_code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  unit_price INTEGER NOT NULL CHECK (unit_price > 0),
  stock INTEGER NOT NULL CHECK (stock >= 0)
);
CREATE TABLE CustomerOrder (
  order_id INTEGER PRIMARY KEY,
  seller_id INTEGER NOT NULL REFERENCES Seller(seller_id),
  customer_id INTEGER REFERENCES Customer(customer_id),
  created_at TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('registered', 'cancelled'))
);
CREATE TABLE OrderItem (
  order_id INTEGER NOT NULL REFERENCES CustomerOrder(order_id),
  product_code TEXT NOT NULL REFERENCES Product(product_code),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price INTEGER NOT NULL CHECK (unit_price > 0),
  PRIMARY KEY (order_id, product_code)
);
CREATE TABLE OrderCancellation (
  order_id INTEGER PRIMARY KEY REFERENCES CustomerOrder(order_id),
  cancelled_at TEXT NOT NULL
);
CREATE TABLE StockMovement (
  movement_id INTEGER PRIMARY KEY,
  product_code TEXT NOT NULL REFERENCES Product(product_code),
  order_id INTEGER REFERENCES CustomerOrder(order_id),
  kind TEXT NOT NULL CHECK (kind IN ('deduct', 'restore', 'receive')),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  moved_at TEXT NOT NULL,
  CHECK ((kind = 'receive' AND order_id IS NULL) OR (kind <> 'receive' AND order_id IS NOT NULL))
);
