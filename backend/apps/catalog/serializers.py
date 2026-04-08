import uuid as uuid_lib
from rest_framework import serializers
from django.db import connection
from .models import Category


class CategorySerializer(serializers.ModelSerializer):
    children = serializers.SerializerMethodField()
    is_leaf = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ['id', 'uuid', 'name', 'order', 'icon', 'parent', 'is_leaf', 'children']

    def get_children(self, obj):
        return CategorySerializer(obj.children.all(), many=True, context=self.context).data

    def get_is_leaf(self, obj):
        return not obj.children.all().exists()


class CategoryDetailSerializer(CategorySerializer):
    ancestors = serializers.SerializerMethodField()

    class Meta(CategorySerializer.Meta):
        fields = CategorySerializer.Meta.fields + ['ancestors']

    def get_ancestors(self, obj):
        if not obj.parent_id:
            return []
        with connection.cursor() as cursor:
            cursor.execute("""
                WITH RECURSIVE ancestors(id, name, uuid, parent_id, depth) AS (
                    SELECT id, name, CAST(uuid AS TEXT), parent_id, 1
                    FROM catalog_category
                    WHERE id = %s
                    UNION ALL
                    SELECT c.id, c.name, CAST(c.uuid AS TEXT), c.parent_id, a.depth + 1
                    FROM catalog_category c
                    JOIN ancestors a ON c.id = a.parent_id
                )
                SELECT id, name, uuid FROM ancestors ORDER BY depth DESC
            """, [obj.parent_id])
            rows = cursor.fetchall()
        return [{'id': row[0], 'name': row[1], 'uuid': str(uuid_lib.UUID(row[2]))} for row in rows]


class CategoryWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['name', 'parent', 'order', 'icon']


class CategoryReorderSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    order = serializers.IntegerField(min_value=0)
