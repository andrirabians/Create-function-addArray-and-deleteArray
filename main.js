let tasks = [];

function todoList(){{
    
    return {
        addTask : function(task){
            tasks.push(task)
        },
        deleteTask: function(task){
            tasks = tasks.filter(items => items != task)
        },
        deleteTaskFirstItem: function(task){
            tasks.shift(task)
        },
        deleteTaskLastItem:function (task){
            tasks.pop(task)
        },
    };
}}

const todo = todoList()

todo.addTask("abc")
todo.addTask("cde")
todo.addTask("def")
todo.addTask("1")
todo.addTask("2")
todo.addTask("3")
todo.addTask("4")

todo.deleteTask("def")
todo.deleteTaskFirstItem()
todo.deleteTaskLastItem()

console.log(tasks)