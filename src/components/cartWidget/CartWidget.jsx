import "../cartWidget/cartWidget.css";

const CartWidget = () => {
    return (
        <div className="cart-widget">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">13</span>
        </div>
    );
};


export default CartWidget;