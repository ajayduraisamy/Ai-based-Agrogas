import numpy as np
import pickle
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import matplotlib.pyplot as plt
from tkinter import Tk, filedialog
import os

# -------------------- Load Model --------------------
model = load_model("final_crop_model.h5")
img_size = (224, 224)

# -------------------- Load Class Labels --------------------
with open("class_labels.pkl", "rb") as f:
    class_indices = pickle.load(f)

# Convert dict → list ordered by index
class_labels = [k for k, v in sorted(class_indices.items(), key=lambda item: item[1])]
print("Loaded class labels:", class_labels)

# -------------------- Select Multiple Images --------------------
root = Tk()
root.withdraw()
file_paths = filedialog.askopenfilenames(
    title="Select Images",
    filetypes=[("Image files", "*.jpg *.jpeg *.png")]
)

print(f"Selected {len(file_paths)} files.")

if len(file_paths) == 0:
    print("No images selected. Exiting.")
    exit()

# -------------------- Predict and Display --------------------
for img_path in file_paths:
    if not os.path.exists(img_path):
        print(f"File not found: {img_path}")
        continue

    # Load and preprocess
    img = image.load_img(img_path, target_size=img_size)
    img_array = image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0)
    img_array /= 255.0

    # Predict
    preds = model.predict(img_array)
    class_idx = np.argmax(preds, axis=1)[0]
    class_name = class_labels[class_idx]
    confidence = preds[0][class_idx] * 100

    # Console output
    print(f"Image: {img_path}")
    print(f"Predicted Label: {class_name}, Confidence: {confidence:.2f}%\n")

    # Display image with prediction
    plt.imshow(img)
    plt.title(f"{class_name} ({confidence:.2f}%)")
    plt.axis('off')
    plt.show()
