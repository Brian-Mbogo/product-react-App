import { Card, Col, Row } from 'react-bootstrap';

import product from '../../data/product';
import ProductDescription from './ProductDescription';
import ProductImage from './ProductImage';
import ProductName from './ProductName';
import ProductPrice from './ProductPrice';

export default function ProductCard() {
  return (
    <Card className="product-card mx-auto shadow-lg">
      <Row className="g-0">
        <Col md={4}>
          <ProductImage src={product.image.src} alt={product.image.alt} />
        </Col>
        <Col md={8}>
          <Card.Body>
            <ProductName name={product.name} />
            <ProductPrice price={product.price} />
            <ProductDescription description={product.description} />
          </Card.Body>
        </Col>
      </Row>
    </Card>
  );
}
