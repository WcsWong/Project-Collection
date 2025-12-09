<?php
// Check if file is uploaded
if ($_FILES['file']['error'] === UPLOAD_ERR_OK) {
    // Specify the destination directory
    $destinationDir = '../img/product/';

    // Generate a unique file name
    $uniqueCode = uniqid();
    $fileExtension = pathinfo($_FILES['file']['name'], PATHINFO_EXTENSION);
    
    // Validate file type (optional)
    $allowedExtensions = array('jpg', 'jpeg', 'png', 'gif');
    if (!in_array(strtolower($fileExtension), $allowedExtensions)) {
        die('Invalid file format. Allowed formats: JPG, JPEG, PNG, GIF');
    }
    
    // Validate file size (optional)
    $maxFileSize = 10 * 1024 * 1024; // 10 MB
    if ($_FILES['file']['size'] > $maxFileSize) {
        die('File size exceeds the maximum limit (10 MB).');
    }

    // Construct the new file name
    $newFileName = $uniqueCode . '.' . $fileExtension;

    // Move the uploaded file to the destination directory
    if (move_uploaded_file($_FILES['file']['tmp_name'], $destinationDir . $newFileName)) {
        echo $newFileName;
    } else {
        echo 'Failed to move uploaded file.';
    }
} else {
    echo 'Error uploading file.';
}

?>
