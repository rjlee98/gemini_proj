import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, ListGroup, Badge, ProgressBar, ButtonGroup } from 'react-bootstrap';

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      return JSON.parse(savedTodos);
    } else {
      return [];
    }
  });
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;
  const progress = todos.length === 0 ? 0 : Math.round((completedCount / todos.length) * 100);

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow">
            <Card.Body>
              <h1 className="text-center mb-4">할 일 목록</h1>

              <div className="mb-4">
                <ProgressBar now={progress} label={`${progress}%`} variant="success" animated />
              </div>

              <Form onSubmit={addTodo} className="mb-4 d-flex gap-2">
                <Form.Control
                  type="text"
                  placeholder="새로운 할 일을 입력하세요..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                <Button variant="primary" type="submit">
                  추가
                </Button>
              </Form>

              <div className="d-flex justify-content-center mb-3">
                <ButtonGroup>
                  <Button
                    variant={filter === 'all' ? 'primary' : 'outline-primary'}
                    onClick={() => setFilter('all')}
                  >
                    전체
                  </Button>
                  <Button
                    variant={filter === 'active' ? 'primary' : 'outline-primary'}
                    onClick={() => setFilter('active')}
                  >
                    진행 중
                  </Button>
                  <Button
                    variant={filter === 'completed' ? 'primary' : 'outline-primary'}
                    onClick={() => setFilter('completed')}
                  >
                    완료됨
                  </Button>
                </ButtonGroup>
              </div>

              <ListGroup variant="flush">
                {filteredTodos.length === 0 ? (
                  <div className="text-center text-muted py-3">
                    {filter === 'all' ? '할 일이 없습니다.' : 
                     filter === 'active' ? '진행 중인 할 일이 없습니다.' : '완료된 할 일이 없습니다.'}
                  </div>
                ) : (
                  filteredTodos.map((todo) => (
                    <ListGroup.Item
                      key={todo.id}
                      className="d-flex justify-content-between align-items-center"
                    >
                      <div className="d-flex align-items-center gap-2" style={{ flex: 1, cursor: 'pointer' }} onClick={() => toggleComplete(todo.id)}>
                        <Form.Check 
                          type="checkbox"
                          checked={todo.completed}
                          readOnly
                          style={{ pointerEvents: 'none' }}
                        />
                        <span
                          style={{
                            textDecoration: todo.completed ? 'line-through' : 'none',
                            color: todo.completed ? '#6c757d' : 'inherit',
                          }}
                        >
                          {todo.text}
                        </span>
                      </div>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => deleteTodo(todo.id)}
                      >
                        삭제
                      </Button>
                    </ListGroup.Item>
                  ))
                )}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default App;