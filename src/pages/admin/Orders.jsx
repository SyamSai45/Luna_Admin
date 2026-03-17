import { useState, useEffect } from 'react';
import axios from 'axios';

const Orders = () => {

    const [orders, setOrders] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [currentOrder, setCurrentOrder] = useState(null);
    const [statusFilter, setStatusFilter] = useState('');
    const [dateFilter, setDateFilter] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalOrders, setTotalOrders] = useState(0);

    const ordersPerPage = 10;

    useEffect(() => {
        fetchOrders();
    }, [currentPage, statusFilter, dateFilter, searchTerm]);

    const fetchOrders = async () => {

        setLoading(true);

        try {

            const res = await axios.get(
                "http://localhost:5055/api/users/allorders"
            );

            const data = res.data || [];

            setOrders(data);
            setTotalOrders(data.length);

        } catch (err) {

            console.error("Failed to fetch orders:", err);
            setOrders([]);

        } finally {

            setLoading(false);

        }
    };

    const updateOrderStatus = async (orderId, newStatus) => {

        try {

            await axios.put(
                `http://localhost:5055/api/users/updateorderstatus/${orderId}`,
                { orderStatus: newStatus }
            );

            setOrders(prev =>
                prev.map(order =>
                    order._id === orderId
                        ? { ...order, orderStatus: newStatus }
                        : order
                )
            );

        } catch (error) {

            console.error("Failed to update order status:", error);
            fetchOrders();

        }

    };

    const updatePaymentStatus = async (orderId, newStatus) => {

        try {

            await axios.put(
                `http://localhost:5055/api/users/updatepaymentstatus/${orderId}`,
                { paymentStatus: newStatus }
            );

            setOrders(prev =>
                prev.map(order =>
                    order._id === orderId
                        ? { ...order, paymentStatus: newStatus }
                        : order
                )
            );

        } catch (error) {

            console.error("Failed to update payment status:", error);
            fetchOrders();

        }

    };

    const totalPages = Math.ceil(totalOrders / ordersPerPage);

    return (

        <div className="container py-5">

            {/* Filters */}

            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-3">

                <h2 className="mb-0 text-primary">Order Management</h2>

                <div className="d-flex flex-column flex-md-row gap-3">

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search by name or email"
                        style={{ minWidth: "180px" }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <select
                        className="form-select"
                        style={{ minWidth: "180px" }}
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >

                        <option value="">Filter by Status</option>
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancel request">Cancel request</option>
                        <option value="Cancelled">Cancelled</option>

                    </select>

                    <input
                        type="date"
                        className="form-control"
                        style={{ minWidth: "180px" }}
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                    />

                </div>

            </div>


            {/* TABLE */}

            {loading ? (

                <div className="text-center py-5">
                    <div className="spinner-border text-primary"></div>
                </div>

            ) : (

                <div className="card shadow-sm">

                    <div
                        className="card-header"
                        style={{
                            background:
                                "linear-gradient(to right, #A66CFF, #9C9EFE)",
                            color: "white",
                        }}
                    >
                        <h6 className="m-0">Orders List</h6>
                    </div>

                    <div className="card-body p-0">

                        <div className="table-responsive">

                            <table className="table table-hover mb-0">

                                <thead className="table-light">

                                    <tr>
                                        <th>Order ID</th>
                                        <th>Customer</th>
                                        <th>Email</th>
                                        <th>Date</th>
                                        <th>Status</th>
                                        <th>Payment</th>
                                        <th>Total</th>
                                        <th>Actions</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {orders?.length > 0 ? (

                                        orders.map((order) => (

                                            <tr key={order._id}>

                                                <td>{order._id}</td>

                                                <td>
                                                    {order.shippingAddress?.fullName ||
                                                        "N/A"}
                                                </td>

                                                <td>
                                                    {order.user?.email ||
                                                        "N/A"}
                                                </td>

                                                <td>
                                                    {new Date(
                                                        order.createdAt
                                                    ).toLocaleDateString()}
                                                </td>

                                                <td>

                                                    <select
                                                        className="form-select form-select-sm"
                                                        value={order.orderStatus}
                                                        onChange={(e) =>
                                                            updateOrderStatus(
                                                                order._id,
                                                                e.target.value
                                                            )
                                                        }
                                                    >

                                                        <option value="Pending">
                                                            Pending
                                                        </option>
                                                        <option value="Confirmed">
                                                            Confirmed
                                                        </option>
                                                        <option value="Shipped">
                                                            Shipped
                                                        </option>
                                                        <option value="Delivered">
                                                            Delivered
                                                        </option>
                                                        <option value="Cancel request">
                                                            Cancel request
                                                        </option>
                                                        <option value="Cancelled">
                                                            Cancelled
                                                        </option>

                                                    </select>

                                                </td>

                                                <td>

                                                    <select
                                                        className="form-select form-select-sm"
                                                        value={order.paymentStatus}
                                                        onChange={(e) =>
                                                            updatePaymentStatus(
                                                                order._id,
                                                                e.target.value
                                                            )
                                                        }
                                                    >

                                                        <option value="Pending">
                                                            Pending
                                                        </option>
                                                        <option value="Completed">
                                                            Completed
                                                        </option>
                                                        <option value="Cancelled">
                                                            Cancelled
                                                        </option>

                                                    </select>

                                                </td>

                                                <td>
                                                    ₹
                                                    {Number(
                                                        order.totalAmount || 0
                                                    ).toFixed(2)}
                                                </td>

                                                <td>

                                                    <button
                                                        className="btn btn-sm btn-outline-primary"
                                                        onClick={() => {
                                                            setCurrentOrder(
                                                                order
                                                            );
                                                            setShowModal(true);
                                                        }}
                                                    >
                                                        View
                                                    </button>

                                                </td>

                                            </tr>

                                        ))

                                    ) : (

                                        <tr>
                                            <td
                                                colSpan="8"
                                                className="text-center text-muted py-4"
                                            >
                                                No orders found
                                            </td>
                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            )}

            {/* MODAL */}

            {showModal && currentOrder && (

                <div
                    className="modal show fade d-block"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >

                    <div className="modal-dialog modal-lg modal-dialog-scrollable">

                        <div className="modal-content">

                            <div className="modal-header">

                                <h5 className="modal-title">
                                    Order Details - {currentOrder._id}
                                </h5>

                                <button
                                    className="btn-close"
                                    onClick={() => setShowModal(false)}
                                ></button>

                            </div>

                            <div className="modal-body">

                                <h6 className="fw-bold mb-3">
                                    Order Items
                                </h6>

                                <table className="table table-bordered">

                                    <thead className="table-light">

                                        <tr>
                                            <th>Product</th>
                                            <th>Price</th>
                                            <th>Qty</th>
                                            <th>Total</th>
                                        </tr>

                                    </thead>

                                    <tbody>

                                        {currentOrder.products?.map(
                                            (item, index) => (

                                                <tr key={index}>

                                                    <td>
                                                        {item.productId?.name ||
                                                            "N/A"}
                                                    </td>

                                                    <td>
                                                        ₹
                                                        {Number(
                                                            item.price || 0
                                                        ).toFixed(2)}
                                                    </td>

                                                    <td>{item.quantity}</td>

                                                    <td>
                                                        ₹
                                                        {(
                                                            (item.price || 0) *
                                                            item.quantity
                                                        ).toFixed(2)}
                                                    </td>

                                                </tr>

                                            )
                                        )}

                                    </tbody>

                                </table>

                            </div>

                            <div className="modal-footer">

                                <button
                                    className="btn btn-danger"
                                    onClick={() => setShowModal(false)}
                                >
                                    Close
                                </button>

                                <button
                                    className="btn btn-success"
                                    onClick={() => window.print()}
                                >
                                    Invoice
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
};

export default Orders;