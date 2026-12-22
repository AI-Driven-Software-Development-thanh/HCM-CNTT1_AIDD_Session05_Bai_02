import {useEffect, useState} from 'react';

export default function Rooms({onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmingId, setConfirmingId] = useState(null);
  const [archivingId, setArchivingId] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/api/rooms?includeArchived=1')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setRooms(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const archiveRoom = async (id) => {
    setArchivingId(id);
    setError('');
    try {
      const response = await fetch(`/api/rooms/${id}/archive`, {method: 'PATCH'});
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || 'Không thể ngừng dùng phòng');
      }
      setRooms((prev) => prev.map((room) => (room.id === id ? result.room : room)));
      setConfirmingId(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setArchivingId(null);
    }
  };

  if (loading) {
    return <p className="status-text">Đang tải danh sách phòng...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  if (rooms.length === 0) {
    return (
      <div className="empty-state">
        <p>Chưa có phòng họp nào.</p>
      </div>
    );
  }

  return (
    <section aria-label="Danh sách phòng họp">
      <p className="rooms-subtitle">Chọn phòng họp phù hợp và đặt lịch nhanh chóng</p>
      <div className="room-grid">
        {rooms.map((room) => {
          const isArchived = Boolean(room.archivedAt);
          const isConfirming = confirmingId === room.id;
          const isArchiving = archivingId === room.id;
          return (
            <article key={room.id} className={isArchived ? 'room-card archived' : 'room-card'}>
              <div className="room-card-info">
                <div className="room-title-row">
                  <h2 className="room-name">{room.name}</h2>
                  {isArchived && <span className="badge-archived">Đã ngừng sử dụng</span>}
                </div>
                <p className="room-capacity">Sức chứa: {room.capacity} người</p>
              </div>
              {!isArchived && !isConfirming && (
                <div className="room-actions">
                  <button
                    type="button"
                    className="btn-primary room-book-btn"
                    onClick={() => onBookRoom(room.id)}
                  >
                    Đặt phòng này
                  </button>
                  <button
                    type="button"
                    className="btn-danger-outline"
                    onClick={() => setConfirmingId(room.id)}
                  >
                    Ngừng dùng phòng
                  </button>
                </div>
              )}
              {!isArchived && isConfirming && (
                <div className="inline-confirm" role="alert">
                  <p className="inline-confirm-text">
                    Xác nhận ngừng dùng <strong>{room.name}</strong>? Lịch sử đặt phòng vẫn được giữ nguyên.
                  </p>
                  <div className="room-actions">
                    <button
                      type="button"
                      className="btn-primary"
                      disabled={isArchiving}
                      onClick={() => archiveRoom(room.id)}
                    >
                      {isArchiving ? 'Đang xử lý...' : 'Xác nhận ngừng dùng'}
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      disabled={isArchiving}
                      onClick={() => setConfirmingId(null)}
                    >
                      Hủy
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
