 function downloadPDF() {
            // Select the element to be converted
            const element = document.getElementById('voucher');
            
            // Options for html2pdf
            const opt = {
                margin:       [0, 0, 0, 0], // Top, Left, Bottom, Right
                filename:     'Booking_Voucher.pdf',
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { scale: 2, useCORS: true },
                jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            // Remove the dashed borders temporarily for a clean print
            const editables = document.querySelectorAll('.editable');
            editables.forEach(el => el.style.borderBottom = 'none');

            // Generate the PDF
            html2pdf().set(opt).from(element).save().then(() => {
                // Restore the dashed borders after PDF is generated
                editables.forEach(el => el.style.borderBottom = '1px dashed #ccc');
            });
        }