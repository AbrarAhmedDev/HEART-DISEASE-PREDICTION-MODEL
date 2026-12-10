
import pandas as pd
import joblib
from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

print("Loading Cardiovascular Disease Dataset...")

BASE_DIR = Path(__file__).resolve().parent

dataset_path = BASE_DIR / "dataset" / "cardio_train.csv"
model_dir = BASE_DIR / "models"

model_dir.mkdir(exist_ok=True)

df = pd.read_csv(dataset_path, sep=";")

print("Dataset Shape:", df.shape)

df = df.drop(columns=["id"], errors="ignore")
df = df.dropna()

df["age"] = df["age"] / 365.25

X = df.drop("cardio", axis=1)
y = df["cardio"]

print("\nFeatures:", X.shape)
print("Target:", y.shape)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print("\nTraining Records:", len(X_train))
print("Testing Records:", len(X_test))

model = DecisionTreeClassifier(
    criterion="gini",
    max_depth=5,
    min_samples_split=20,
    min_samples_leaf=10,
    random_state=42
)

print("\nTraining Decision Tree Classifier...")

model.fit(X_train, y_train)

joblib.dump(
    model,
    model_dir / "decision_tree_model.pkl"
)

joblib.dump(
    {
        "X_test": X_test,
        "y_test": y_test
    },
    model_dir / "decision_tree_test_data.pkl"
)

print("\nTraining Completed Successfully!")
print("Decision Tree Model Saved Successfully!")
print("Test Data Saved Successfully!")
