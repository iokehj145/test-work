import { defineStore } from 'pinia'
import Task from './components/Task';
export const useToDo = defineStore('toDo', {
    state: () => ({
        toDoList: JSON.parse(localStorage.getItem('toDo') || '[]') as Task[],
    }),
    getters: {
        getToDoList: (state) => state.toDoList
    },
    actions: {
        updateList(){
            localStorage.setItem('toDo', JSON.stringify(this.toDoList))
        },
        addTask(task: string) {
            this.toDoList.push({done: false, text: task })
            this.updateList()
        },
        turnTask(id: number) {
            this.toDoList[id].done = !this.toDoList[id].done
            this.updateList()
        },
        removeTask(id: number) {
            this.toDoList.splice(id, 1)
            this.updateList()
        }
    }
})