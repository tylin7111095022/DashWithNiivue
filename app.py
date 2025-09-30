import dash
from dash import html

app = dash.Dash(__name__)

app.layout = html.Div(children=[
    html.Canvas(id="gl", width="1000px", height="600px",
                style={"border": "1px solid #ccc"}),

    html.Script(src="assets/main.mjs", type="module"),
], style={
    'width': '1000px',
    'height': '600px',
    'border': '1px solid black',
})

if __name__ == '__main__':
    app.run(debug=True)
