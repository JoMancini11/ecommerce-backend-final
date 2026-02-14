export const generateMockProducts = () => {
    const products = [];
    for (let i = 0; i < 100; i++) {
        products.push({
            title: `Producto prueba ${i}`,
            price: Math.floor(Math.random() * 1000),
            stock: Math.floor(Math.random() * 50),
            category: "Pruebas"
        });
    }
    return products;
};