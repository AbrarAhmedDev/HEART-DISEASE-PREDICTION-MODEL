
import joblib
from pathlib import Path

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    classification_report,
    roc_auc_score
)

print("Loading Trained KNN Model...")

BASE_DIR = Path(__file__).resolve().parent
model_dir = BASE_DIR / "models"

# Load model
model = joblib.load(
    model_dir / "knn_model.pkl"
)

# Load test data
test_data = joblib.load(
    model_dir / "knn_test_data.pkl"
)

X_test = test_data["X_test"]
y_test = test_data["y_test"]

print("\nModel Loaded Successfully!")

# Make predictions
print("\nMaking Predictions...")

y_pred = model.predict(X_test)

y_prob = model.predict_proba(X_test)[:, 1]

# Calculate evaluation metrics
accuracy = accuracy_score(y_test, y_pred)

precision = precision_score(
    y_test, y_pred, zero_division=0
)

recall = recall_score(
    y_test, y_pred, zero_division=0
)

f1 = f1_score(
    y_test, y_pred, zero_division=0
)

roc_auc = roc_auc_score(y_test, y_prob)

# Confusion matrix
cm = confusion_matrix(
    y_test, y_pred, labels=[0, 1]
)

tn, fp, fn, tp = cm.ravel()

specificity = tn / (tn + fp) if (tn + fp) > 0 else 0

# Display results
print("\n================================")
print(" KNN CLASSIFICATION RESULTS")
print("================================")

print("\nAlgorithm: K-Nearest Neighbors")
print("K Value: 5")

print(f"\nAccuracy:    {accuracy:.4f} ({accuracy*100:.2f}%)")
print(f"Precision:   {precision:.4f} ({precision*100:.2f}%)")
print(f"Recall:      {recall:.4f} ({recall*100:.2f}%)")
print(f"F1-Score:    {f1:.4f} ({f1*100:.2f}%)")
print(f"Specificity: {specificity:.4f} ({specificity*100:.2f}%)")
print(f"ROC-AUC:     {roc_auc:.4f}")

print("\nConfusion Matrix:")
print(cm)

print("\nClassification Report:")

print(
    classification_report(
        y_test,
        y_pred,
        target_names=[
            "No Cardiovascular Disease",
            "Cardiovascular Disease"
        ],
        zero_division=0
    )
)

print("\n================================")
print(" KNN EVALUATION COMPLETED")
print("================================")
