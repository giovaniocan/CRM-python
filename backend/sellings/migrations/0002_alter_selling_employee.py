import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('employees', '0002_alter_employee_id'),
        ('sellings', '0001_initial'),
    ]

    operations = [
        migrations.AlterField(
            model_name='selling',
            name='employee',
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name='sellings',
                to='employees.employee',
            ),
        ),
    ]

