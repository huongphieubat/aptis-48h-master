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
  { id: 'b1', from: d(28, '08:00'), to: d(28, '08:30'), task: 'Ôn lại thẻ công thức', goal: 'Nhớ sau một đêm', tab: 'formula' },
  { id: 'b2', from: d(28, '08:30'), to: d(28, '10:00'), task: '', goal: 'Tăng tỷ lệ đúng so với lần đo', flex: 0 },
  { id: 'b3', from: d(28, '10:15'), to: d(28, '11:45'), task: 'Viết email quản lý cho 3 loại đề', goal: '120 đến 150 từ, 25 phút mỗi bài', tab: 'writing' },
  { id: 'b4', from: d(28, '14:00'), to: d(28, '16:45'), task: 'Đề thử đủ 5 phần, cùng khung giờ thi', goal: 'Làm liền mạch, không tra cứu', tab: 'test' },
  { id: 'b5', from: d(28, '19:30'), to: d(28, '20:30'), task: '', goal: 'Hiểu vì sao sai từng câu trong đề thử', flex: 0 },
  { id: 'b6', from: d(28, '20:30'), to: d(28, '21:15'), task: '', goal: 'Sửa phần yếu thứ hai', flex: 1 },
  { id: 'c1', from: d(29, '08:00'), to: d(29, '09:30'), task: 'Nói 6 đề chưa gặp, viết 1 email', goal: 'Không cần nhìn khung', tab: 'speaking' },
  { id: 'c2', from: d(29, '09:45'), to: d(29, '10:15'), task: 'Nghe lại một phần cho quen tai, rồi nghỉ', goal: 'Không học thêm nội dung mới', tab: 'listening' },
]
export const DRILL: Record<Skill, { tab: TabId; task: string }> = {
  listening: { tab: 'listening', task: 'Luyện Nghe: xem 6 bẫy và tín hiệu, nghe lại câu sai kèm lời bài nghe' },
  reading: { tab: 'reading', task: 'Luyện Đọc: xếp câu và nối tiêu đề, xáo trộn rồi làm lại' },
  writing: { tab: 'writing', task: 'Luyện Viết: Part 3 và email quản lý, chép bài nhờ Claude chấm' },
  speaking: { tab: 'speaking', task: 'Luyện Nói: Part 4 và tả ảnh, nghe lại bản ghi của mình' },
  gv: { tab: 'grammar', task: 'Ôn Ngữ pháp và Từ vựng: 9 chủ điểm và làm lại câu sai' },
}
