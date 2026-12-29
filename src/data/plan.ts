import type { TabId } from '../types'
import type { Skill } from './tests'

/** flex: buổi dành cho kỹ năng yếu thứ nhất (0) hoặc thứ hai (1) theo kết quả làm bài. */
export interface Slot { id: string; from: string; to: string; task: string; goal: string; tab?: TabId; flex?: 0 | 1 }
export const EXAM = '2026-12-29T14:00:00+07:00'
const d = (day: number, t: string) => `2026-12-${day}T${t}:00+07:00`
export const SLOTS: Slot[] = [
  { id: 'a1', from: d(27, '15:30'), to: d(27, '16:15'), task: 'Đo năng lực: làm Ngữ pháp, Nghe, Đọc', goal: 'Trang biết phần nào yếu nhất', tab: 'test' },
  { id: 'a2', from: d(27, '16:30'), to: d(27, '18:00'), task: 'Thuộc công thức: 4 bước, 8 mở câu, 6 lý do', goal: 'Qua hết thẻ mà không cần xem đáp án', tab: 'formula' },
  { id: 'a3', from: d(27, '19:15'), to: d(27, '19:45'), task: 'Sửa bối cảnh cho đúng chuyện thật, ghi 5 chuyện còn thiếu', goal: 'Không còn ô trống', tab: 'context' },
  { id: 'a4', from: d(27, '19:45'), to: d(27, '20:45'), task: 'Nói Part 1, 2, 3 với đề ngẫu nhiên và ảnh', goal: 'Câu đầu luôn chứa từ khóa của đề', tab: 'speaking' },
  { id: 'a5', from: d(27, '20:45'), to: d(27, '21:15'), task: 'Đo năng lực: làm Nói và Viết', goal: 'Đủ kết quả 5 phần', tab: 'test' },
  { id: 'a6', from: d(27, '21:15'), to: d(27, '21:35'), task: 'Xem review trong nhóm, nhập câu hỏi vào mục Đề của tôi', goal: '10 đề Nói, 5 đề Viết', tab: 'speaking' },
  { id: 'n1', from: d(28, '14:45'), to: d(28, '15:00'), task: 'Bấm Thử micro, bật chuyển lời nói thành chữ', goal: 'Nghe lại được giọng của mình', tab: 'speaking' },
  { id: 'n2', from: d(28, '15:00'), to: d(28, '16:00'), task: 'Nói Part 1: 12 câu, mỗi câu 30 giây, đủ Đáp, Lý do, Ví dụ, Kết', goal: 'Nói kín 30 giây ở 9 trên 12 câu', tab: 'speaking' },
  { id: 'n3', from: d(28, '16:10'), to: d(28, '17:10'), task: 'Viết 1 email quản lý và 3 câu Part 3, chép bài nhờ Claude chấm', goal: 'Email 120 đến 150 từ trong 25 phút', tab: 'writing' },
  { id: 'n4', from: d(28, '17:15'), to: d(28, '18:00'), task: 'Nói Part 2 và 3: 4 bộ ảnh, đủ 3 câu mỗi bộ', goal: 'Tả hoặc so sánh ảnh liền 45 giây', tab: 'speaking' },
  { id: 'n5', from: d(28, '19:15'), to: d(28, '20:15'), task: 'Nói Part 4: 3 câu chuyện, mỗi chuyện 2 đề', goal: 'Trả lời đủ 3 câu trong 2 phút', tab: 'speaking' },
  { id: 'n6', from: d(28, '20:20'), to: d(28, '21:00'), task: 'Đề thử: làm phần Nghe', goal: 'Đề mới, làm một lần, xem lại câu sai', tab: 'test' },
  { id: 'n7', from: d(28, '21:00'), to: d(28, '21:30'), task: 'Viết lại email buổi chiều theo lỗi đã được chỉ ra', goal: 'Không lặp lại lỗi cũ', tab: 'writing' },
  { id: 'c0', from: d(29, '08:00'), to: d(29, '08:20'), task: 'Tự kiểm tra câu cố định: 6 lý do, 6 ví dụ, 4 câu kết', goal: 'Qua hết thẻ mà không xem đáp án', tab: 'formula' },
  { id: 'c1', from: d(29, '08:20'), to: d(29, '09:30'), task: 'Đề thử: làm phần Nói, rồi nói thêm 4 câu bất kỳ', goal: 'Không cần nhìn khung', tab: 'test' },
  { id: 'c3', from: d(29, '09:40'), to: d(29, '10:10'), task: 'Viết 1 email loại chưa viết', goal: '120 đến 150 từ', tab: 'writing' },
  { id: 'c2', from: d(29, '10:15'), to: d(29, '10:35'), task: 'Nghe vài đoạn cho quen tai, rồi nghỉ', goal: 'Không học thêm nội dung mới', tab: 'listening' },
]
export const DRILL: Record<Skill, { tab: TabId; task: string }> = {
  listening: { tab: 'listening', task: 'Luyện Nghe: xem 6 bẫy và tín hiệu, nghe lại câu sai kèm lời bài nghe' },
  reading: { tab: 'reading', task: 'Luyện Đọc: xếp câu và nối tiêu đề, xáo trộn rồi làm lại' },
  writing: { tab: 'writing', task: 'Luyện Viết: Part 3 và email quản lý, chép bài nhờ Claude chấm' },
  speaking: { tab: 'speaking', task: 'Luyện Nói: Part 4 và tả ảnh, nghe lại bản ghi của mình' },
  gv: { tab: 'grammar', task: 'Ôn Ngữ pháp và Từ vựng: 9 chủ điểm và làm lại câu sai' },
}
