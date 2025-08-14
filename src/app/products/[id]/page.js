export default function ProductDetail({ params }) {
    const { id } = params;
    return (
      <div className="page-container">
        <h1>Product Detail for Product #{id}</h1>
        <p>This is a dynamic route showcasing product {id}.</p>
      </div>
    );
  }