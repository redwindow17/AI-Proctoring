# Machine Learning Flask Backend

## Setup Instructions

Follow these steps to set up and run the backend for your machine learning project.

### Prerequisites

- Python 3.x installed
- Virtual environment setup

### Installation Steps

1. **Create a Virtual Environment**

   ```sh
   python -m venv .venv
   ```

2. **Activate the Virtual Environment**

   - On Windows:
     ```sh
     .venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```sh
     source .venv/bin/activate
     ```

3. **Install Dependencies**

   ```sh
   pip install -r requirements.txt
   ```

4. **Set Environment Variables**
   Create a `.env` file and add the following keys:

   ```
   VISION_ENDPOINT=your_vision_api_endpoint
   VISION_KEY=your_vision_api_key
   ```

5. **Run the Flask App**

   ```sh
   python app.py
   ```

### Environment Variables (Optional)

You may need to set environment variables for configuration. Example:

```sh
export FLASK_APP=app.py
export FLASK_ENV=development
```

### API Endpoints

| Method | Endpoint          | Description                                                               |
| ------ | ----------------- | ------------------------------------------------------------------------- |
| POST   | `/predict_people` | Sends an image in base64 format and detects people using Azure Vision API |

### Troubleshooting

- Ensure the virtual environment is activated before running any commands.
- If dependencies fail to install, try upgrading `pip`:
  ```sh
  pip install --upgrade pip
  ```
- Check if `.env` variables are correctly set.
- If the API call fails, verify `VISION_ENDPOINT` and `VISION_KEY` are correct.


**Author:** halish richard
