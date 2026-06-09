const viewMoreButtons = document.querySelectorAll('.btn-view-more');

viewMoreButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        // DOM Traverse: Tìm thẻ cha bọc ngoài cùng của section hiện tại
        const currentSection = button.closest('.per-exp-section');
        
        // Từ thẻ cha, tìm xuống phần tử chứa nội dung (List) tương ứng
        // Sử dụng querySelector chọn các class danh sách (list) có bên trong section đó
        const contentBox = currentSection.querySelector('.per-exp-list, .per-hobby-list, .per-languages-list');

        if (contentBox) {
            // Toggle class 'hidden' để ẩn/hiện nội dung
            contentBox.classList.toggle('hidden');

            // Kiểm tra xem nội dung đang ẩn hay hiện để đổi text và icon của nút
            if (contentBox.classList.contains('hidden')) {
                // Trạng thái: Đang ẨN -> Đổi thành View More
                button.innerHTML = '<i class="fa-solid fa-caret-down"></i> VIEW MORE';
                button.classList.remove('view-less');
            } else {
                // Trạng thái: Đang HIỆN -> Đổi thành View Less
                button.innerHTML = '<i class="fa-solid fa-caret-up"></i> VIEW LESS';
                button.classList.add('view-less');
            }
        }
    });
});