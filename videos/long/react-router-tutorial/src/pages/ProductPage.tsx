import { useParams } from "react-router-dom";

import { useLocation } from "react-router-dom";
import { useSearchParams } from 'react-router-dom';

export default function ProductPage() {
  const { productId } = useParams();
  console.log(productId); // "123"

  const location = useLocation();

  console.log(location.pathname);
  // "/profiles/123"

  // /products?keyword=phone&page=2
  const [searchParams] = useSearchParams();

  const keyword = searchParams.get('keyword');
  const page = searchParams.get('page');

  console.log(keyword); // "phone"
  console.log(page); // "2"

  return (
    <div>
      <h1>Product Page detail: {productId}</h1>
    </div>
  );
}
