import React from 'react';
import { History, Swords, Flag, Award, ArrowRight } from 'lucide-react';
import { COLOR_CONFIG } from '../game/constants';

export function RecentMoves({ history = [] }) {
  const getEventIcon = (type) => {
    switch (type) {
      case 'capture':
        return <Swords size={13} className="event-icon text-red-500" />;
      case 'finish':
        return <Flag size={13} className="event-icon text-amber-500" />;
      case 'winner':
        return <Award size={13} className="event-icon text-yellow-500" />;
      default:
        return <ArrowRight size={13} className="event-icon text-blue-500" />;
    }
  };

  return (
    <div className="recent-moves-panel">
      <div className="recent-moves-header">
        <div className="header-title-row">
          <History size={16} className="text-slate-500" />
          <h4 className="panel-title">Game History</h4>
        </div>
        <span className="events-count-pill">{history.length} Events</span>
      </div>

      <div className="moves-list-scroll">
        {history.length === 0 ? (
          <p className="empty-history-text">No moves recorded yet.</p>
        ) : (
          history.slice(0, 30).map((item) => {
            const colorConf = item.playerColor ? COLOR_CONFIG[item.playerColor] : null;

            return (
              <div key={item.id} className={`history-item history-${item.type || 'info'}`}>
                <div className="item-icon-col">{getEventIcon(item.type)}</div>
                <div className="item-content-col">
                  <p className="item-text">{item.text}</p>
                  <span className="item-timestamp">{item.time}</span>
                </div>
                {colorConf && (
                  <span
                    className="item-color-pip"
                    style={{ backgroundColor: colorConf.hex }}
                    title={colorConf.name}
                  />
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
