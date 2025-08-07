from db import db

class Post(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    content = db.Column(db.String(500), nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "content": self.content
        }
