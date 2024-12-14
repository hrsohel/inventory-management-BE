const successMessage = (status, statusCode, message, data = []) => {status, statusCode, message, data }

exports.addProduct = async (req, res) => {
     try {
          return res.status(201).json(successMessage(true, 201, "product added", []))
     } catch (error) {
          return res.status(500).json(successMessage(false, 500, "Server error", error.message))
     }
}