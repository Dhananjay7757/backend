from .auth import login, register

def init_routes(app):
    app.add_url_rule('/login', view_func=login, methods=['POST'])
    app.add_url_rule('/register', view_func=register, methods=['POST'])