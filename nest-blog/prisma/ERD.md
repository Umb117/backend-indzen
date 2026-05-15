```mermaid
erDiagram

  "User" {
    String id "🗝️"
    String email 
    String name 
    String avatar "❓"
    String role 
    }
  

  "Article" {
    String id "🗝️"
    String title 
    String content 
    String preview "❓"
    String category 
    String image "❓"
    Int likes 
    DateTime createdAt 
    }
  

  "Comment" {
    String id "🗝️"
    String content 
    DateTime createdAt 
    }
  

  "Channel" {
    String id "🗝️"
    String name 
    String description "❓"
    String avatar "❓"
    Int subscribers_count 
    DateTime createdAt 
    }
  

  "Subscription" {
    String id "🗝️"
    }
  

  "SavedArticle" {
    String id "🗝️"
    }
  
    "Article" }o--|| "User" : "author"
    "Article" }o--|o "Channel" : "channel"
    "Comment" }o--|| "User" : "author"
    "Comment" }o--|| "Article" : "article"
    "Channel" }o--|| "User" : "owner"
    "Subscription" }o--|| "User" : "subscriber"
    "Subscription" }o--|| "Channel" : "channel"
    "SavedArticle" }o--|| "User" : "user"
    "SavedArticle" }o--|| "Article" : "article"
```
