## @Entity
-This class represents database.
## @Id
-Make this field primary key.
## @GeneratedValue(strategy = GenerationType.IDENTITY)
-Tells database to handle id auto generation, so we don't need to create unique id.
## @Column
-Checks the email/password/name is present or not.
## @Builder
User user = User.builder()
                .email("test@mail.com")
                .fullName("Kamal Raj")
                .role(UserRole.DONOR)
                .build();
## FetchType.LAZY
-don't load the Donation or User data from the database until I actually ask for it.
