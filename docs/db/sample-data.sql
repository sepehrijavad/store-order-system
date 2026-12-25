INSERT INTO Seller VALUES (1, 'فروشنده نمونه');
INSERT INTO Customer VALUES (1, 'مشتری نمونه');
-- موجودی‌ها وضعیت پس از سفارش ۱ هستند (پیش از آن: ۲۵، ۱۲۰، ۱)
INSERT INTO Product VALUES ('P-101', 'دفتر ۱۰۰ برگ', 40000, 22);
INSERT INTO Product VALUES ('P-102', 'خودکار آبی', 10000, 110);
INSERT INTO Product VALUES ('P-103', 'کلاسور', 45000, 1);
INSERT INTO CustomerOrder VALUES (1, 1, 1, '2026-12-20', 'registered');
INSERT INTO OrderItem VALUES (1, 'P-101', 3, 40000);
INSERT INTO OrderItem VALUES (1, 'P-102', 10, 10000);
INSERT INTO StockMovement VALUES (1, 'P-101', 1, 'deduct', 3, '2026-12-20');
INSERT INTO StockMovement VALUES (2, 'P-102', 1, 'deduct', 10, '2026-12-20');
