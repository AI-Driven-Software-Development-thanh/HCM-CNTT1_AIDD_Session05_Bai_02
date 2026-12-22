import {useEffect, useState} from 'react';

const empty = {roomId: '', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({initialRoomId}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({...empty, roomId: initialRoomId ? String(initialRoomId) : ''});
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => response.json())
      .then((data) => {
        setRooms(data);
        setForm((prev) => {
          const validIds = new Set(data.map((r) => String(r.id)));
          const preferred = initialRoomId ? String(initialRoomId) : prev.roomId;
          const nextRoomId = validIds.has(preferred) ? preferred : (data[0] ? String(data[0].id) : '');
          return {...prev, roomId: nextRoomId};
        });
      });
  }, [initialRoomId]);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify(form),
    });
    const result = await response.json();
    setMessage(response.ok ? 'Đã đặt phòng' : result.error);
  };

  if (rooms.length === 0) {
    return <p className="status-text">Hiện không có phòng nào đang hoạt động để đặt mới.</p>;
  }

  return (
    <form onSubmit={submit}>
      <label>Phòng <select {...field('roomId')}>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <label>Nội dung <input {...field('title')} /></label>
      <label>Ngày <input type="date" {...field('date')} /></label>
      <label>Từ <input type="time" {...field('startTime')} /></label>
      <label>Đến <input type="time" {...field('endTime')} /></label>
      <button>Đặt phòng</button>
      <p>{message}</p>
    </form>
  );
}
