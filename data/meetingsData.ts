export interface Meeting {
    id: number;
    title: string;
    type: 'lesson_study' | 'regular';
    date: string;
    time: string;
    location: string;
    status: 'upcoming' | 'past';
    participants: string[];
    agenda: { title: string; details: string }[];
    attachments: { name: string; url: string }[];
}

export const meetingsData: Meeting[] = [
    {
        id: 1,
        title: 'Nghiên cứu bài học: "Chí Phèo" - Lớp 11',
        type: 'lesson_study',
        date: '28-11-2025',
        time: '14:00 - 16:00',
        location: 'Phòng họp A201',
        status: 'upcoming',
        participants: ['Tổ Ngữ Văn', 'Ban Giám Hiệu'],
        agenda: [
            { title: 'Phần 1: Phân tích mục tiêu bài dạy', details: 'Thống nhất các yêu cầu cần đạt về kiến thức, kỹ năng, thái độ.' },
            { title: 'Phần 2: Thảo luận về chuỗi hoạt động', details: 'Góp ý về các hoạt động học tập, phương pháp tổ chức.' },
            { title: 'Phần 3: Phân công nhiệm vụ', details: 'GV. Lan Anh dạy minh họa, các GV khác dự giờ và ghi chép.' },
        ],
        attachments: [
            { name: 'GiaoAn_ChiPheo.docx', url: '#' },
            { name: 'PhieuDuGio_Mau.pdf', url: '#' },
        ]
    },
    {
        id: 2,
        title: 'Họp tổ chuyên môn Ngữ Văn tháng 11/2025',
        type: 'regular',
        date: '20-11-2025',
        time: '09:00 - 10:30',
        location: 'Văn phòng Tổ Ngữ Văn',
        status: 'past',
        participants: ['Toàn bộ giáo viên Tổ Ngữ Văn'],
        agenda: [
            { title: '1. Sơ kết công tác tháng 10', details: 'Đánh giá các mặt đã làm được và chưa được.' },
            { title: '2. Triển khai kế hoạch tháng 11', details: 'Phổ biến các kế hoạch, cuộc thi sắp tới.' },
            { title: '3. Thảo luận chuyên môn', details: 'Chia sẻ kinh nghiệm về việc ứng dụng CNTT trong giảng dạy.' },
            { title: '4. Ý kiến khác', details: '' },
        ],
        attachments: [
            { name: 'KeHoach_Thang11.pdf', url: '#' },
        ]
    },
    {
        id: 3,
        title: 'Họp tổ định kỳ - Tháng 12/2025',
        type: 'regular',
        date: '18-12-2025',
        time: '09:00 - 10:30',
        location: 'Văn phòng Tổ Ngữ Văn',
        status: 'upcoming',
        participants: ['Toàn bộ giáo viên Tổ Ngữ Văn'],
        agenda: [
            { title: '1. Sơ kết công tác tháng 11', details: 'Rút kinh nghiệm các hoạt động đã diễn ra.' },
            { title: '2. Kế hoạch ôn tập thi học kỳ I', details: 'Thống nhất nội dung, cấu trúc đề, lịch ôn tập.' },
            { title: '3. Phân công coi và chấm thi', details: 'Lên danh sách phân công chi tiết.' },
        ],
        attachments: []
    }
];
