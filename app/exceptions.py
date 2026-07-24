class DuplicateEmailError(Exception):
    """Попытка регистрации по уже занятому email."""

    pass


class ProfileNotFoundError(Exception):
    """Профиль не найден по ID или user_id."""

    pass


class InvalidCredentialsError(Exception):
    """Неверный email или пароль."""

    pass


class UserBlockedError(Exception):
    """Пользователь заблокирован."""

    pass
