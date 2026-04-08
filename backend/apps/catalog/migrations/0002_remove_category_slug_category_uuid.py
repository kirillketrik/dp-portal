import uuid6
from django.db import migrations, models


def populate_uuids(apps, schema_editor):
    Category = apps.get_model('catalog', 'Category')
    for category in Category.objects.all():
        category.uuid = uuid6.uuid7()
        category.save(update_fields=['uuid'])


class Migration(migrations.Migration):

    dependencies = [
        ('catalog', '0001_initial'),
    ]

    operations = [
        migrations.RemoveField(
            model_name='category',
            name='slug',
        ),
        migrations.AddField(
            model_name='category',
            name='uuid',
            field=models.UUIDField(null=True, editable=False),
        ),
        migrations.RunPython(populate_uuids, migrations.RunPython.noop),
        migrations.AlterField(
            model_name='category',
            name='uuid',
            field=models.UUIDField(default=uuid6.uuid7, editable=False, unique=True),
        ),
    ]
