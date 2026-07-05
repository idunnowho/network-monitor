use tokio::net::TcpListener;
use tower_http::cors::{Any,CorsLayer};
use axum::{
    routing::get,
    Json,
    Router,
    http::{HeaderValue, Method},
};

use serde::{Deserialize, Serialize};
use serde_json::json;

#[tokio::main]
async fn main() {
    let cors = CorsLayer::new()
        .allow_origin(
            HeaderValue::from_static("http://localhost:5173")
        )
        .allow_methods([Method::GET, Method::POST])
        .allow_headers(Any);

    let app = Router::new().route("/", get(hello)).layer(cors);

    let listener = TcpListener::bind("localhost:3000")
            .await
            .unwrap();

    println!("Server running on {:?}", listener);
    axum::serve(listener, app).await.unwrap();


}

// basic hello function that return some content in json
async fn hello() -> Json<serde_json::Value> {
    Json(json!({
        "message": "Hello from rust!",
        "success": true
    }))
}