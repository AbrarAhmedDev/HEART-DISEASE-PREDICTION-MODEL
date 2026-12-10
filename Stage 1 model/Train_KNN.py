
import pandas as pd
import joblib
from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.neighbors import KNeighborsClassifier

print("Loading Cardiovascular Disease Dataset...")

BASE_DIR = Path(__file__).resolve().parent

dataset_path = BASE_DIR / "dataset" / "cardio_train.csv"
model_dir = BASE_DIR / "models"

model_dir.mkdir(exist_ok=True)

# Load dataset
df = pd.read_csv(dataset_path, sep=";")

print("Dataset Shape:", df.shape)

# Data preprocessing
df = df.drop(columns=["id"], errors="ignore")
df = df.dropna()

# Convert age from days into years
df["age"] = df["age"] / 365.25

# Separate features and target
X = df.drop("cardio", axis=1)
y = df["cardio"]

print("\nFeatures:", X.shape)
print("Target:", y.shape)

# Split dataset into 80% training and 20% testing
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print("\nTraining Records:", len(X_train))
print("Testing Records:", len(X_test))

# Create KNN Pipeline
model = Pipeline([
    ("scaler", StandardScaler()),
    ("knn", KNeighborsClassifier(
        n_neighbors=3,
        weights="uniform",
        metric="minkowski",
        p=2
    ))
])

# Train KNN model
print("\nTraining KNN Model with K=5...")

model.fit(X_train, y_train)

# Save trained model
joblib.dump(
    model,
    model_dir / "knn_model.pkl"
)

# Save test data
joblib.dump(
    {
        "X_test": X_test,
        "y_test": y_test
    },
    model_dir / "knn_test_data.pkl"
)

print("\nKNN Training Completed Successfully!")
print("Model saved at: models/knn_model.pkl")
print("Test data saved at: models/knn_test_data.pkl")
