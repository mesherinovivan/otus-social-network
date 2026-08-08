from itertools import cycle

from sqlalchemy import create_engine

from app import database


def test_read_session_uses_one_replica_for_whole_transaction(monkeypatch) -> None:
    first_replica = create_engine("sqlite://")
    second_replica = create_engine("sqlite://")
    monkeypatch.setattr(database, "_read_bind_cycle", cycle((first_replica, second_replica)))

    first_session = database.RoutingSession(info={"read_only": True})
    second_session = database.RoutingSession(info={"read_only": True})

    assert first_session.get_bind() is first_replica
    assert first_session.get_bind() is first_replica
    assert second_session.get_bind() is second_replica

    first_session.close()
    second_session.close()
    first_replica.dispose()
    second_replica.dispose()


def test_write_session_always_uses_primary() -> None:
    session = database.RoutingSession(info={"read_only": False})

    assert session.get_bind() is database.engine.sync_engine

    session.close()
