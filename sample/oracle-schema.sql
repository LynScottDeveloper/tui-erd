-- Sample Oracle Schema for TUI-ERD Testing

CREATE TABLE categories (
    id NUMBER(10) GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR2(100) NOT NULL UNIQUE,
    description CLOB
);

CREATE TABLE products (
    id NUMBER(10) GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    category_id NUMBER(10),
    name VARCHAR2(255) NOT NULL,
    price NUMBER(10,2) NOT NULL,
    stock NUMBER(10) DEFAULT 0,
    CONSTRAINT fk_product_category FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE customers (
    id NUMBER(10) GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    first_name VARCHAR2(100) NOT NULL,
    last_name VARCHAR2(100) NOT NULL,
    email VARCHAR2(255) NOT NULL UNIQUE
);

CREATE TABLE orders (
    id NUMBER(10) GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id NUMBER(10) NOT NULL,
    status VARCHAR2(20) DEFAULT 'pending',
    total NUMBER(10,2) NOT NULL,
    CONSTRAINT fk_order_customer FOREIGN KEY (customer_id) REFERENCES customers(id)
);

CREATE TABLE order_items (
    id NUMBER(10) GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    order_id NUMBER(10) NOT NULL,
    product_id NUMBER(10) NOT NULL,
    quantity NUMBER(10) NOT NULL,
    price NUMBER(10,2) NOT NULL,
    CONSTRAINT fk_item_order FOREIGN KEY (order_id) REFERENCES orders(id),
    CONSTRAINT fk_item_product FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_orders_customer ON orders(customer_id);
