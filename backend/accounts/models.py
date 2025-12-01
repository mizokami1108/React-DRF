from django.contrib.auth.models import AbstractUser
from django.db import models


class CustomUser(AbstractUser):
    """
    カスタムユーザーモデル
    将来的に追加フィールドを拡張可能
    """
    email = models.EmailField('メールアドレス', unique=True)
    first_name = models.CharField('名', max_length=30, blank=True)
    last_name = models.CharField('姓', max_length=30, blank=True)
    created_at = models.DateTimeField('作成日時', auto_now_add=True)
    updated_at = models.DateTimeField('更新日時', auto_now=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    class Meta:
        verbose_name = 'ユーザー'
        verbose_name_plural = 'ユーザー'

    def __str__(self):
        return self.email
